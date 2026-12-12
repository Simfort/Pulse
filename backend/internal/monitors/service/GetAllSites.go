package service

import (
	"pulse/internal/monitors"
	"pulse/internal/monitors/repository"
)

type Filters = repository.Filters

func (s *Service) GetAllSites(data Filters) ([]monitors.Site, error) {
	return s.repo.GetAllSites(data)
}
