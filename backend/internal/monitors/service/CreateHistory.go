package service

import (
	"pulse/internal/monitors"
)

func (s *Service) CreateHistory(data monitors.HistoryMonitor) (int, error) {
	return s.repo.CreateHistory(data)
}
