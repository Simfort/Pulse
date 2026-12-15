package service

import "pulse/internal/monitors"

func (s *Service) GetHistory(id int) (monitors.HistoryMonitor, error) {
	return s.repo.GetHistory(id)
}
