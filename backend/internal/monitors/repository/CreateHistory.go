package repository

import "pulse/internal/monitors"

func (r *SQLiteRepository) CreateHistory(data monitors.HistoryMonitor) (int, error) {
	query := `
	INSERT INTO monitor_checks (site_id,latency,bytes_length,status_code,is_up)
	VALUES(?,?,?,?,?)
	RETURNING id
	`

	var id int

	err := r.db.QueryRow(query, data.SiteId, data.Latency, data.BytesLength, data.StatusCode, data.IsUp).Scan(&id)
	if err != nil {
		return -1, err
	}
	return id, err
}
