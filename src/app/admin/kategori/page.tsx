'use client'

import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export interface IKategori {
    id: number
    nama: string
}

export default function KategoriPage() {
    const [data, setData] = useState<IKategori[]>([])
    const [selectedId, setSelectedId] = useState<number | null>(null)
    const [editNama, setEditNama] = useState("")

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        try {
            const res = await api.get('kategori')
            setData(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    const openEdit = (kategori: IKategori) => {
        setSelectedId(kategori.id)
        setEditNama(kategori.nama)
    }

    const updateData = async () => {
        try {
            const token = localStorage.getItem("token")

            await api.put(
                `kategori/${selectedId}`,
                {
                    nama: editNama
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            showToast("Kategori berhasil diupdate", "success")
            getData()
        } catch (error: any) {
            showToast(error?.response?.data?.error || "Update gagal","danger")
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Are you sure?')

        if (isAgree) {
            try {
                const token = localStorage.getItem("token")

                const res = await api.delete(`kategori/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                showToast(res.data.message, 'success')
                getData()
            } catch (error: any) {
                showToast(error?.response?.data?.error || "Delete gagal",'danger')
            }
        }
    }

    return (
        <div>
            <h4>Data Kategori</h4>

            <Link href={'/admin/kategori/create'}>
                <button type="button" className="btn btn-success">Tambah Kategori</button>
            </Link>

            <table className="table table-hover mt-4 table-striped">
                <thead>
                    <tr>
                        <td>Nama Kategori</td>
                        <td>Aksi</td>
                    </tr>
                </thead>

                <tbody>
                    {data.map((d) => (
                        <tr key={d.id}>
                            <td>{d.nama}</td>
                            <td>
                                <div className="d-flex gap-2">
                                    <button type="button" className="btn btn-warning" data-bs-toggle="modal" data-bs-target="#editModal" onClick={() => openEdit(d)}>Edit</button>
                                    <button onClick={() => deleteData(d.id)} type="button" className="btn btn-danger">Delete</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Modal Edit */}
            <div className="modal fade" id="editModal" tabIndex={-1}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5>Edit Kategori</h5>
                            <button
                                className="btn-close"
                                data-bs-dismiss="modal"
                            />
                        </div>

                        <div className="modal-body">
                            <label>Nama Kategori</label>
                            <input
                                className="form-control"
                                value={editNama}
                                onChange={(e) =>
                                    setEditNama(e.target.value)
                                }
                            />
                        </div>

                        <div className="modal-footer">
                            <button
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>

                            <button
                                className="btn btn-primary"
                                onClick={updateData}
                                data-bs-dismiss="modal"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}