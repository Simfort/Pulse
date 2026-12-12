package repository

type CreateSiteData struct {
	Title string
	Url   string
}

func (r *Repository) CreateSite(data CreateSiteData) (int, error) {
	query := `
	INSERT INTO sites (title,url)
	VALUES (?,?)
	RETURNING id
	`

	var id int

	err := r.db.QueryRow(query, data.Title, data.Url).Scan(&id)

	if err != nil {
		return -1, err
	}

	return id, nil
}
