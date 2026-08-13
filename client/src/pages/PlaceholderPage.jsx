import React from 'react';

export default function PlaceholderPage({ title }) {
  return (
    <main className="content">
      <p className="eyebrow">Planned route</p>
      <h1>{title}</h1>
      <p>Coming in a later phase.</p>
    </main>
  );
}
