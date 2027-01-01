export const Navigation = () => {
  return (
    <nav id='menu' className='navbar navbar-default navbar-fixed-top'>
      <div className='container'>
        <div className='navbar-header'>
          <button
            type='button'
            className='navbar-toggle collapsed'
            data-toggle='collapse'
            data-target='#bs-example-navbar-collapse-1'
          >
            <span className='sr-only'>Toggle navigation</span>
            <span className='icon-bar'></span>
            <span className='icon-bar'></span>
            <span className='icon-bar'></span>
          </button>
          <a className='navbar-brand page-scroll' href='#page-top'>
            <span className='brand-dot'></span>
            Akash Kushwaha
          </a>
        </div>

        <div
          className='collapse navbar-collapse'
          id='bs-example-navbar-collapse-1'
        >
          <ul className='nav navbar-nav navbar-right'>
            <li>
              <a href='#about' className='page-scroll'>
                About
              </a>
            </li>
            <li>
              <a href='#experience' className='page-scroll'>
                Experience
              </a>
            </li>
            <li>
              <a href='#skills' className='page-scroll'>
                Skills
              </a>
            </li>
            <li>
              <a href='#portfolio' className='page-scroll'>
                Projects
              </a>
            </li>
            <li>
              <a href='#contact' className='page-scroll'>
                Contact
              </a>
            </li>
            <li>
              <a
                href='/Akash_Kushwaha_Resume.pdf'
                download='Akash_Kushwaha_Resume.pdf'
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
