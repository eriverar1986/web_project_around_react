export default function NewCard() {
  return (
    <form
      className="popup__form"
      name="card-form"
      id="new-card-form"
      noValidate
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_card-name"
          id="place-name"
          maxLength="30"
          minLength="2"
          name="place-name"
          placeholder="Título"
          required
          type="text"
        />
        <span className="popup__error place-name-error"></span>
      </label>
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_url"
          id="place-link"
          name="link"
          placeholder="Enlace a la imagen"
          required
          type="url"
        />
        <span className="popup__error place-link-error"></span>
      </label>
      <button className="button popup__button" type="submit">
        Crear
      </button>
    </form>
  );
}
