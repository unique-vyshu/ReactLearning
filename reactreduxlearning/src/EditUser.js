import { useState } from "react";
import { useDispatch } from "react-redux";
import { editUser } from "./StoreFolder/UserSlicer";
import { useNavigate } from "react-router-dom";

const EditUserForm = ({ user, onCloseEdit }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: user.name,
        age: user.age,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(
            editUser({
                id: user.id,
                name: formData.name,
                age: Number(formData.age),
            })
        );
      //  onClose();  
      onCloseEdit();
        navigate("/");  
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Edit User</h3>
            <input type="text" name="name" value={formData.name} onChange={handleChange}

            />
            <input type="number" name="age" value={formData.age} onChange={handleChange}
              
            />
            <button type="submit" style={{ marginLeft: "10px" }}>
                Save
            </button>
            <button type="button" onClick={onCloseEdit} style={{ marginLeft: "10px" }}>
                Cancel
            </button>
        </form>
    );
};

export { EditUserForm };
