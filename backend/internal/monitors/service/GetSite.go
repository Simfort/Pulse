package service

import "pulse/internal/monitors"

func (s *Service) GetSite(id int) (monitors.Site, error) {
	return s.repo.GetSite(id)
}
