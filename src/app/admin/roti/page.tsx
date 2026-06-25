'use client'

import { api } from "@/lib/axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { showToast } from "@/components/toast/Toast";

export interface IKategori {
    id: number
    nama: string
}

export interface IRoti {
    id: number
    nama: string
    harga: number
    kategoriId: number
    kategori?: IKategori
}

export default function AdminRotiPage() {
    const [rotis, setRotis] = useState<IRoti[]>([])
    const [kategoriList, setKategoriList] = useState<IKategori[]>([])

    const [selectedId, setSelectedId] = useState<number | null>(null)
    const [editNama, setEditNama] = useState("")
    const [editHarga, setEditHarga] = useState(0)
    const [editKategoriId, setEditKategoriId] = useState("")

    const getData = async () => {
        try {
            const res = await api.get('roti')
            setRotis(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    const getKategori = async () => {
        try {
            const res = await api.get('kategori')
            setKategoriList(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
        getKategori()
    }, [])

    const openEdit = (roti: IRoti) => {
        setSelectedId(roti.id)
        setEditNama(roti.nama)
        setEditHarga(roti.harga)
        setEditKategoriId(String(roti.kategoriId))
    }

    const updateData = async () => {
        try {
            const token = localStorage.getItem("token")

            await api.put(
                `roti/${selectedId}`,
                {
                    nama: editNama,
                    harga: editHarga,
                    kategoriId: Number(editKategoriId)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            showToast("Roti berhasil diupdate", "success")
            getData()
        } catch (error: any) {
            showToast(error?.response?.data?.error || "Update gagal","danger")
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm("Are you sure?")

        if (isAgree) {
            try {
                const token = localStorage.getItem("token")

                const res = await api.delete(`roti/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                showToast(res.data.message, "success")
                getData()
            } catch (error: any) {
                showToast(error?.response?.data?.error || "Delete gagal","danger"
                )
            }
        }
    }

    return (
        <div>
            <div className="d-flex justify-content-between">
                <h4>Data Roti</h4>

                <Link href={'/admin/roti/create'}>
                    <button type="button" className="btn btn-success">Tambah Roti</button>
                </Link>
            </div>

            <table className="table table-hover table-striped mt-4">
                <thead>
                    <tr>
                        <td>Nama</td>
                        <td>Kategori</td>
                        <td>Harga</td>
                        <td>Aksi</td>
                    </tr>
                </thead>

                <tbody>
                    {rotis.map((roti) => (
                        <tr key={roti.id}>
                            <td>{roti.nama}</td>
                            <td>{roti.kategori?.nama ?? '-'}</td>
                            <td>Rp {roti.harga}</td>
                            <td>
                                <div className="d-flex gap-2">
                                    <button className="btn btn-warning" data-bs-toggle="modal" data-bs-target="#editModal" onClick={() => openEdit(roti)}>Edit</button>
                                    <button onClick={() => deleteData(roti.id)} className="btn btn-danger">Delete</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="modal fade" id="editModal" tabIndex={-1}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5>Edit Roti</h5>
                            <button className="btn-close" data-bs-dismiss="modal"/>
                        </div>

                        <div className="modal-body">
                            <div className="mb-3">
                                <label>Nama Roti</label>
                                <input className="form-control" value={editNama} onChange={
                                    (e) => setEditNama(e.target.value)
                                    }
                                />
                            </div>

                            <div className="mb-3">
                                <label>Kategori</label>
                                <select className="form-control" value={editKategoriId} onChange={
                                    (e) => setEditKategoriId(e.target.value)
                                    }
                                >
                                    {kategoriList.map((item) => (
                                        <option key={item.id} value={item.id}>{item.nama}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-3">
                                <label>Harga</label>
                                <input type="number" className="form-control" value={editHarga} onChange={
                                    (e) => setEditHarga(Number(e.target.value))
                                    }
                                />
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button className="btn btn-primary" onClick={updateData} data-bs-dismiss="modal">Save Changes</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}