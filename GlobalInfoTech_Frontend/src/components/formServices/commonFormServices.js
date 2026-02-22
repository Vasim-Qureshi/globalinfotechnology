export const updateArrayItem = (data, setter, key, index, field, value) => {
    const updated = [...data[key]];
    updated[index][field] = value;
    setter({ ...data, [key]: updated });
};

export const addArrayItem = (data, setter, key, template) => {
    setter({
        ...data,
        [key]: [...data[key], template],
    });
};

export const removeArrayItem = (data, setter, key, index) => {
    setter({
        ...data,
        [key]: data[key].filter((_, i) => i !== index),
    });
};