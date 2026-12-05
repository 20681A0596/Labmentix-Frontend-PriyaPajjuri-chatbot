function ThemeToggle() {

    const changeTheme = () => {

        document.body.classList.toggle(
            "dark-mode"
        );

        const dark =
            document.body.classList.contains(
                "dark-mode"
            );

        localStorage.setItem(
            "darkMode",
            "dark-mode"
        );
    };

    return (

        <button
            onClick={changeTheme}
            className="theme-btn"
        >

            ☀️

        </button>
    );
}

export default ThemeToggle;