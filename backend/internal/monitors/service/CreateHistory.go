package service

import "pulse/internal/monitors/repository"

type CreateHistoryData = repository.CreateHistoryData

func (s *Service) CreateHistory(data CreateHistoryData) (int, error) {
	return s.repo.CreateHistory(data)
}
