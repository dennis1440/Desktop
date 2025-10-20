import Link from 'next/link';


function Navbar() {
  return (
    <nav>
        <section>
            <h2>24/7</h2>

            <div>
                <Link href="/">Home</Link>
                
                <Link href={"/>about"}>About Us</div></Link>
                <Link href={"/contact-us"}>Contact</Link>
            </div>

        </section>
      
    </nav>
  );
}

export default Navbar;
