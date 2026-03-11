import Image from 'next/image'
import Link from 'next/link'

const Navbar = () => {
  return (
    <header>
      <nav>
        <Link href="/" className='logo'>
          <Image src='/logo.png' alt='logo' width={50} height={50} />
        </Link>
        <ul>
          <Link href="#events">Home</Link>
          <Link href="#about">Events</Link>
          <Link href="#contact">Create Event</Link>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
