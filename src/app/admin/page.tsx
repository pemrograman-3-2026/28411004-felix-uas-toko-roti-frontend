'use client'

import Link from "next/link"
import { ShieldCheck, Croissant, FolderOpen } from "lucide-react"

export default function DashboardAdmin() {
    return (
        <div className="container mt-4">
            <div className="mb-4">
                <h2 className="fw-bold">Dashboard Admin</h2>
                <p className="text-muted">
                    Selamat datang di ROTI-LIK
                </p>
            </div>

            <div className="row g-4">
                <div className="col-md-4 col-sm-6">
                    <div
                        className="card shadow-sm border-0 h-100"
                        style={{ borderRadius: "16px" }}
                    >
                        <div className="card-body text-center py-4">
                            <ShieldCheck size={42} className="mb-3" />
                            <h5 className="mt-2">Halo Admin</h5>
                            <p className="text-muted mb-0">
                                Kelola semua data toko dari sini
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-sm-6">
                    <Link
                        href="/admin/roti"
                        style={{ textDecoration: "none" }}
                    >
                        <div
                            className="card shadow-sm border-0 h-100"
                            style={{
                                borderRadius: "16px",
                                cursor: "pointer"
                            }}
                        >
                            <div className="card-body text-center py-4">
                                <Croissant size={42} className="mb-3" />
                                <h5 className="mt-2 text-dark">Menu Roti</h5>
                                <p className="text-muted">
                                    Tambah dan kelola roti
                                </p>
                                <button className="btn btn-primary px-4">Buka</button>
                            </div>
                        </div>
                    </Link>
                </div>

                <div className="col-md-4 col-sm-6">
                    <Link
                        href="/admin/kategori"
                        style={{ textDecoration: "none" }}
                    >
                        <div
                            className="card shadow-sm border-0 h-100"
                            style={{
                                borderRadius: "16px",
                                cursor: "pointer"
                            }}
                        >
                            <div className="card-body text-center py-4">
                                <FolderOpen size={42} className="mb-3" />
                                <h5 className="mt-2 text-dark">Kategori</h5>
                                <p className="text-muted">
                                    Atur kategori roti
                                </p>
                                <button className="btn btn-success px-4">Buka</button>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}