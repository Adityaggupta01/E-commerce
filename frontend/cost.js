import React from "react";

import React from 'react';

const Table = ({ data }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Variant</th>
          <th>Pouch/Box</th>
          <th>NoOfSticks/Gms</th>
          <th>Count Raw Batti</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index}>
            <td>{item.number}</td>
            <td>{item.variant}</td>
            <td>{item.Pouch/Box}</td>
            <td>{item.NoOfSticks/Gms}</td>
            <td>{item.CountRawBatti}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;