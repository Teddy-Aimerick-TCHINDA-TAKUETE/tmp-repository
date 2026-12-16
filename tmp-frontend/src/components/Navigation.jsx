const links = [
    { href: '#accueil', label: 'Accueil' },
    { href: '#tableau-de-bord', label: 'Tableau de bord' },
    { href: '#enseignants', label: 'Enseignants' },
    { href: '#documentation', label: 'Documentation' },
]

function Navigation() {

    return (
        <nav aria-label="Navigation principale">
            <ul className="nav flex-lg-column gap-1">
                {links.map((link) => (
                    <li className="nav-item" key={link.href}>
                        <a className="nav-link rounded" href={link.href}>{link.label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navigation
