import Image from 'next/image';
import Link from 'next/link';
import css from './Header.module.css';

function Header() {
    return (
        <header className={`${css.header} 'border-b shadow-[0_4px_6px_-1px_rgba(0,0,0,0.5)] p-4'`}>
            <div className="px-4 py-3 dark:bg-black flex items-center">
                <Image
                    src="/calibri.png"
                    alt="logo"
                    width={120}
                    height={40}
                    className="w-auto"
                    priority
                />
                <Link className="px-2 text-xl" href="/" aria-label="Home">
                    NoteHub
                </Link>

                <nav>
                    <ul className={css.navigation}>
                        <li>
                            <Link href="/">Home</Link>
                        </li>
                        <li>
                            <Link href="/notes">Notes</Link>
                        </li>
                        <li>
                            <Link href="/profile">Profile</Link>
                        </li>
                        <li>
                            <Link href="/about">About</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;
