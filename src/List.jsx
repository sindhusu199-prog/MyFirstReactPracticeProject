function List() {
    const fruits = ["Apple", "Banana", "mango"];
    const students = [
        { id: 1, name: "Anushka" },
        { id: 2, name: "Rahul" }
    ];
    return (
        <>
            <ul>
                {fruits.map((fruit, index) => (
                    <li key={index}>{fruit}</li>
                ))}
            </ul>
            <ul>
                {students.map(student => (
                    <li key={student.id}> {student.name} </li>
                ))}
            </ul>
        </>

    );
}

export default List