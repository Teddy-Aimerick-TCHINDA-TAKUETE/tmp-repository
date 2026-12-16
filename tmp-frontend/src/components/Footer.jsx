
function Footer() {

    return (

        <footer className="next-steps">
            <div className="docs">
                <svg className="icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#documentation-icon"></use>
                </svg>
                <h2>Documentation</h2>
                <ul>
                    <li>
                        <a href="http://localhost:3000/status" target="_blank">
                            Status
                        </a>
                    </li>
                    <li>
                        <a href="http://localhost:3000/api" target="_blank">
                            Api
                        </a>
                    </li>
                </ul>
            </div>
        </footer>

    )
}

export default Footer