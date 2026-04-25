const ContactForm = () => {
  return (
    <form
      action="mailto:contactus@axiomais.com "
      // method="GET"
      encType="text/plain"
    >
      <div className="parent d-flex flex-column p-3 gap-3">
        <div className="user-mail">
          <input
            name="subject"
            type="name"
            required
            placeholder="Add your Name"
            className="input-field"
            suppressHydrationWarning
          />
          <input
            name="subject"
            type="email"
            required
            placeholder="Add your Mail"
            className="input-field"
            suppressHydrationWarning
          />
        </div>

        <div className="user-message w-100 text-center">
          <textarea
            name="body"
            required
            rows={4}
            placeholder="Add your message"
            className="user-message input-field"
            suppressHydrationWarning
          ></textarea>
        </div>
        <div className="w-100 d-flex justify-content-center">
          <button
            type="submit"
            className="send-button"
            suppressHydrationWarning
          >
            Send
          </button>
        </div>
        <div className="line-with-symbol w-100  ">
          <i className="fa-solid fa-diamond fa-rotate-270"></i>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
