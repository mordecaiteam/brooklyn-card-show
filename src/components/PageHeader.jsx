import React from 'react'

export default function PageHeader({ title, children }) {
  return <header className="page-header">
    <div className="wrap page-header-inner">
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  </header>
}
