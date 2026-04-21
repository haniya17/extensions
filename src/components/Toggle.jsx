import { useState } from 'react';
import Switch from "react-switch";

const Toggle = ({id, isActive, update}) => {
    const [checked, setChecked] = useState(false);
    const handleChange = nextChecked => {
        // setChecked(!isActive);
        update(id);
    };

    return (
       
            <Switch
                onChange={handleChange}
                checked={isActive}
                uncheckedIcon={false}
            checkedIcon={false}
            onColor="#EE5F54"
            offColor="#A9A9A9"
                className="react-switch"
            />
    );
};

export default Toggle;