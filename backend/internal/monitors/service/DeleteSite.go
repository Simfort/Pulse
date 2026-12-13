package service

func (s *Service) DeleteSite(id int) (int, error) {
	return s.repo.DeleteSite(id)
}
