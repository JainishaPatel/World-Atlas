export const Contact = () => {
    const handleFormSubmit = (formData) => {
        const formInputData = Object.fromEntries(formData.entries());
        console.log(formInputData);
    };
    return (
        <section className="contact-container">
            <h1>Contact Us</h1>
            <form action={handleFormSubmit}>
                <input
                    type="text"
                    id="username"
                    placeholder="Enter your name"
                    autoComplete="off"
                    required
                    name="username"
                />

                <input
                    type="email"
                    id="email"
                    autoComplete="off"
                    placeholder="Enter you email"
                    required
                    name="email"
                />

                <textarea
                    id="message"
                    autoComplete="off"
                    placeholder="Enter your message"
                    rows="10"
                    required
                    name="message"
                ></textarea>
                <button type="submit" className="contact-btn">
                    Send
                </button>
            </form>
        </section>
    );
};
