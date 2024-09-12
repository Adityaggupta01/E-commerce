import React from 'react';


const Table = ({ data }) => {
  if (!data || data.length === 0) {
    return <p>No data to display.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Number</th>
          <th>Variant</th>
          <th>Pouch</th>
          <th>NoOfSticks</th>
          <th>CountRawBatti</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index}>
            <td>{item.number}</td>
            <td>{item.variant}</td>
            <td>{item.Pouch}</td>
            <td>{item.NoOfSticks}</td>
            <td>{item.CountRawBatti}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;