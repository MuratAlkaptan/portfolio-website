const Footer = ({ t }) => {
    return (
        <footer className="bg-slate-950 py-8 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <p className="text-slate-400">© 2026 Murat Alkaptan. {t.text}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
