package monitors

type MonitorHistoryRepository interface {
	CreateHistory(data HistoryMonitor) (int, error)
	GetHistories(filter Filters) ([]HistoryMonitor, error)
	GetHistory(id int) (HistoryMonitor, error)
}
type MonitorSiteRepository interface {
	CreateSite(data Site) (int, error)
	GetAllSites(filter Filters) ([]Site, error)
	GetSite(id int) (Site, error)
	DeleteSite(id int) (int, error)
}

type MonitorRepository interface {
	MonitorSiteRepository
	MonitorHistoryRepository
}
