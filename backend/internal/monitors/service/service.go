package service

import (
	"pulse/internal/monitors"
)

type Service struct {
	repo monitors.MonitorRepository
}

func NewService(repo monitors.MonitorRepository) *Service {
	return &Service{repo}
}
