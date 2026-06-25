'use client'

import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import React, { useState } from "react"

export default function CreateKategoriPage() {
    const [nama, setNama] = useState('')

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()

        try {
            const token = localStorage.getItem("token")

            const res = await api.post(
                'kategori',
                {
                    nama
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            showToast('Kategori Berhasil Ditambahkan', 'success')
        } catch (error: any) {
            showToast(error?.response?.data?.error || 'Gagal menambah kategori','danger')
        }
    }

    return (
        <div>
            <h4>Input Kategori</h4>

            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Nama Kategori</label>

                            <input
                                type="text"
                                className="form-control form-control-sm py-2"
                                value={nama}
                                onChange={(e) => setNama(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary">Save</button>
                    </form>
                </div>
            </div>
        </div>
    )
}