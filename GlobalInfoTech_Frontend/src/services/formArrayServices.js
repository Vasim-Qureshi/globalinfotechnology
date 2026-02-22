export const addItem = (data, setData, key, template) => {
  setData({ ...data, [key]: [...data[key], template] });
};

export const updateItem = (data, setData, key, index, field, value) => {
  const updated = [...data[key]];
  updated[index][field] = value;
  setData({ ...data, [key]: updated });
};

export const removeItem = (data, setData, key, index) => {
  setData({
    ...data,
    [key]: data[key].filter((_, i) => i !== index),
  });
};