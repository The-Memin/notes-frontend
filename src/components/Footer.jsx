const Footer = () => {
  const footerStyle = {
    color: 'green',
    fontStyle: 'italic',
    fontSize: 16
  }

  return (
    <footer style={footerStyle}>
      <br />
      <em>© 2025 <a href="https://guillermojm.dev/">Guillermo/Software Engineer</a> — Note App. Full Stack Open, Univ. de Helsinki. </em>
    </footer>
  )
}

export default Footer