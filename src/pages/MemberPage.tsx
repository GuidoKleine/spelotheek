function MemberPage() {
  return (
    <>
      <div className="intro-block">
        <h2>Wordt Lid van de speelotheek</h2>
        <form>
          <label>Voornaam:</label>
          <input type="text" id="name" name="name"></input>
          <label>Achternaam:</label>
          <input></input>
          <button>Opsturen</button>
        </form>
      </div>
    </>
  );
}

export default MemberPage;
