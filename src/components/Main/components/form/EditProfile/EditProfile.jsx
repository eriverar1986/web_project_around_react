export default function EditProfile() {
  return (
    <form
      className="popup__form"
      id="edit-profile-form"
      name="profile-form"
      noValidate
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_name"
          id="profile-name"
          maxLength="40"
          minLength="2"
          name="name"
          placeholder="Nombre"
          required
          type="text"
        />
        <span className="popup__error profile-name-error"></span>
      </label>
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_description"
          id="profile-description"
          maxLength="200"
          minLength="2"
          name="description"
          placeholder="Acerca de mí"
          required
          type="text"
        />
        <span className="popup__error profile-description-error"></span>
      </label>
      <button className="button popup__button" type="submit">
        Guardar
      </button>
    </form>
  );
}
