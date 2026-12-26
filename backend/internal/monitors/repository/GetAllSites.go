package repository

import "pulse/internal/monitors"

func (r *SQLiteRepository) GetAllSites(data monitors.Filters) ([]monitors.Site, error) {
	query := `
	SELECT * FROM sites
	LIMIT ?
	OFFSET ?
	`

	queryRows, err := r.db.Query(query, data.Limit, data.Offset)

	if err != nil {
		return nil, err

	}

	defer queryRows.Close()

	sites := []monitors.Site{}

	for queryRows.Next() {
		var site monitors.Site

		if err := queryRows.Scan(&site.Id, &site.Title, &site.Url, &site.CreatedAt); err != nil {
			return nil, err
		}

		sites = append(sites, site)
	}

	if err := queryRows.Err(); err != nil {
		return nil, err

	}
	return sites, nil
}
