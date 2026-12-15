package service

import "pulse/internal/monitors"

func (s *Service) GetHistories(data Filters) ([]monitors.HistoryMonitor, error) {
	return s.repo.GetHistories(data)
}
