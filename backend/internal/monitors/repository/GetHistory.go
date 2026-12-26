package repository

import (
	"database/sql"
	"errors"
	"pulse/internal/monitors"
)

var ErrHistoryNotFound = errors.New("history not found")

func (r *SQLiteRepository) GetHistory(id int) (monitors.HistoryMonitor, error) {
	query := `
	SELECT *
	FROM monitor_checks
	WHERE id = ?
	`

	var history monitors.HistoryMonitor

	err := r.db.QueryRow(query, id).Scan(
		&history.Id,
		&history.SiteId,
		&history.StatusCode,
		&history.Latency,
		&history.BytesLength,
		&history.IsUp,
		&history.CreatedAt)

	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return history, ErrHistoryNotFound
		}
		return history, err
	}

	return history, err
}
