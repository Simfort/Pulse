package service

import "pulse/internal/monitors/repository"

type CreateSiteData = repository.CreateSiteData

func (s *Service) CreateSite(data CreateSiteData) (int, error) {
	return s.repo.CreateSite(data)
}
