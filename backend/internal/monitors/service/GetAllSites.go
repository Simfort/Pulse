package service

import (
	"pulse/internal/monitors"
)

func (s *Service) GetAllSites(data monitors.Filters) ([]monitors.Site, error) {
	return s.repo.GetAllSites(data)
}
