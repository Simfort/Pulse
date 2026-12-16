package service

import "pulse/internal/monitors"

func (s *Service) CreateSite(data monitors.Site) (int, error) {
	return s.repo.CreateSite(data)
}
