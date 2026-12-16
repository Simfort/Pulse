package engine

import (
	"database/sql"
	"fmt"
	"pulse/internal/monitors"
	"pulse/internal/monitors/repository"
	"pulse/internal/monitors/service"
	"pulse/internal/shared"
	"time"
)

func writeHistory(site monitors.Site, s *service.Service) (int, error) {
	data, checkErr := s.GetMonitorData(&shared.Client, site.Url)

	id, saveErr := s.CreateHistory(monitors.HistoryMonitor{
		Latency:     data.Latency,
		BytesLength: data.BytesLength,
		StatusCode:  data.StatusCode,
		IsUp:        checkErr == nil && data.StatusCode < 400,
		SiteId:      site.Id,
	})

	if saveErr != nil {
		return id, saveErr
	}

	return id, checkErr
}

func checkAll(db *sql.DB) {
	repo := repository.NewSQLiteRepository(db)
	s := service.NewService(repo)
	sites, err := s.GetAllSites(monitors.Filters{Limit: 100, Offset: 0})

	if err != nil {
		fmt.Println(err)
		return
	}
	for _, site := range sites {
		_, err := writeHistory(site, s)
		if err != nil {
			fmt.Println(err)
		}
	}
}

func Loop(db *sql.DB) {
	ticker := time.NewTicker(60 * time.Second)
	defer ticker.Stop()
	for range ticker.C {
		checkAll(db)
	}
}
