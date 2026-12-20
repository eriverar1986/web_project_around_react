export default function EditAvatar() {
  return (
    <form
      className="popup__form"
      id="edit-profile-avatar"
      name="avatar-form"
      noValidate
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_url"
          id="avatar-link"
          name="link"
          placeholder="Enlace a la imagen"
          required
          type="url"
        />
        <span className="popup__error avatar-link-error"></span>
      </label>
      <button className="button popup__button" type="submit">
        Guardar
      </button>
    </form>
  );
}
