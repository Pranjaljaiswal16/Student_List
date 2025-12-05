const List = ({ Students }) => {
  return (
    <>
      {Students.map((Student, i) => {
        const { id, image, firstName, lastName, skills } = Student;

        return (
          <div key={id} className="person">
            <img src={image} alt={image} />

            <div>
              <h4>
                {firstName} <span>{lastName}</span>
              </h4>
              <h3>{skills}</h3>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default List;
