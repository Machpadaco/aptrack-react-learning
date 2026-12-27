function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="app-footer">
      <p>© {year} Machpadaco Global Services</p>
      <p>APTrack Workflow Manager · React Learning Project</p>
    </footer>
  )
}

export default Footer