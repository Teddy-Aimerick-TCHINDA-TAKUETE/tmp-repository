function Footer() {

    return (
        <footer id="documentation" className="bg-dark text-white px-4 py-3">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                <p className="mb-0">Teacher Management Platform</p>

                <ul className="list-inline mb-0">
                    <li className="list-inline-item">Documentation :</li>
                    <li className="list-inline-item">
                        <a className="link-light" href="http://localhost:3000/status" target="_blank">
                            Statut de l'API
                        </a>
                    </li>
                    <li className="list-inline-item">
                        <a className="link-light" href="http://localhost:3000/api" target="_blank">
                            Routes de l'API
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    )
}

export default Footer
