package monitors

const TABLE_SITE = `CREATE TABLE IF NOT EXISTS sites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    url TEXT NOT NULL UNIQUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);`

type Site struct {
	Id        int    `json:"id"`
	Title     string `json:"title"`
	Url       string `json:"url"`
	CreatedAt string `json:"created_at"`
}

const TABLE_HISTORY_MONITOR = `CREATE TABLE IF NOT EXISTS monitor_checks(
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	site_id INTEGER NOT NULL,
	status_code INTEGER,
	latency REAL,
	bytes_length INTEGER,
	is_up BOOLEAN NOT NULL,
	checked_at DATETIME DEFAULT CURRENT_TIMESTAMP,

	FOREIGN KEY (site_id)
		REFERENCES sites(id)
		ON DELETE CASCADE

)`

type HistoryMonitor struct {
	Id          int     `json:"id"`
	SiteId      int     `json:"site_id"`
	Latency     float64 `json:"latency"`
	BytesLength int64   `json:"bytes_length"`
	StatusCode  int     `json:"status_code"`
	IsUp        bool    `json:"is_up"`
	CreatedAt   string  `json:"created_at"`
}
