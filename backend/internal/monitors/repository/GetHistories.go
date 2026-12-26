package repository

import "pulse/internal/monitors"

func (r *SQLiteRepository) GetHistories(data monitors.Filters) ([]monitors.HistoryMonitor, error) {
	query := `SELECT * FROM monitor_checks
	LIMIT ?
	OFFSET ?`

	rows, err := r.db.Query(query, data.Limit, data.Offset)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	histories := []monitors.HistoryMonitor{}

	for rows.Next() {
		history := monitors.HistoryMonitor{}

		if err := rows.Scan(
			&history.Id,
			&history.SiteId,
			&history.StatusCode,
			&history.Latency,
			&history.BytesLength,
			&history.IsUp,
			&history.CreatedAt,
		); err != nil {
			return nil, err
		}

		histories = append(histories, history)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return histories, nil
}
