import { useState } from 'react';
import data from '../data.js';
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

function Home() {
    const [appData, setAppData] = useState(data);
    const [filter, setFilter] = useState("all");

    function removeItem(id) {
        const updatedData = appData.filter((item) => item.id !== id);
        setAppData(updatedData);
    }

    function updateItem(id ) {
        const updatedData = appData.map((item) => {
            if (item.id === id) return { ...item, isActive:  !item.isActive  }
            return item;
        });
        setAppData(updatedData);
    }

    const filteredData = appData.filter((item) => {
        if (filter === "active") return item.isActive;
        if (filter === "inactive") return !item.isActive;
        return true;
    })

    return (
        <>
            <div className='top'>
                <h2>Extensions List</h2>
                <div className='buttons'>
                    <Button text="All" clickHandler={() => setFilter("all")} />
                    <Button text="Active" clickHandler={() => setFilter("active")} />
                    <Button text="Inactive" clickHandler={() => setFilter("inactive")} />
                </div>

            </div>

            <div className="card-container">
                {filteredData.map((item) => (
                    <Card
                        key={item.id}
                        id={item.id}
                        logo={item.logo}
                        name={item.name}
                        description={item.description}
                        isActive={item.isActive}
                        remove={removeItem}
                        update={updateItem} />
                ))}
            </div>
        </>
    )
}

export default Home;