package engine

import (
	"database/sql"
	"fmt"
	"pulse/internal/monitors"
	"pulse/internal/monitors/repository"
	"pulse/internal/monitors/service"
	"pulse/internal/shared"
	"sync"
	"time"
)

func writeHistory(siteChan chan monitors.Site, s *service.Service, wg *sync.WaitGroup) {

	defer wg.Done()

	for site := range siteChan {
		data, checkErr := s.GetMonitorData(&shared.Client, site.Url)

		id, saveErr := s.CreateHistory(monitors.HistoryMonitor{
			Latency:     data.Latency,
			BytesLength: data.BytesLength,
			StatusCode:  data.StatusCode,
			IsUp:        checkErr == nil && data.StatusCode < 400,
			SiteId:      site.Id,
		})
		if saveErr != nil {
			fmt.Printf("Error: %v in id %v \n", saveErr, id)
		}
	}

}

func checkAll(db *sql.DB) {
	repo := repository.NewSQLiteRepository(db)
	s := service.NewService(repo)
	sites, err := s.GetAllSites(monitors.Filters{Limit: 100, Offset: 0})

	if err != nil {
		fmt.Println(err)
		return
	}

	var wg sync.WaitGroup

	sitesChan := make(chan monitors.Site)
	workersCount := 5

	for range workersCount {
		wg.Add(1)
		go writeHistory(sitesChan, s, &wg)
	}

	for _, site := range sites {
		sitesChan <- site
	}

	close(sitesChan)
	wg.Wait()
}

func Loop(db *sql.DB) {
	ticker := time.NewTicker(60 * time.Second)
	defer ticker.Stop()
	for range ticker.C {
		checkAll(db)
	}
}
