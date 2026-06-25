'use client'

import { api } from "@/lib/axios"
import React, { useEffect, useState } from "react"
import { showToast } from "@/components/toast/Toast"
import { useRouter } from "next/navigation"

interface IKategori {
    id: number
    nama: string
}

export default function AdminCreateRotiPage() {
    const router = useRouter()

    const [kategori, setKategori] = useState<IKategori[]>([])
    const [nama, setNama] = useState('')
    const [harga, setHarga] = useState(0)
    const [kategoriId, setKategoriId] = useState('')

    const getKategori = async () => {
        try {
            const res = await api.get('kategori')
            setKategori(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getKategori()
    }, [])

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()

        try {
            const token = localStorage.getItem("token")

            const payload = {
                nama,
                harga,
                kategoriId: Number(kategoriId)
            }

            await api.post('roti',payload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            showToast('Roti berhasil ditambah', 'success')
            router.push('/admin/roti')
        } catch (error: any) {
            showToast(error?.response?.data?.error || 'Gagal menambah roti','danger')
        }
    }

    return (
        <div>
            <h4>Input Roti</h4>

            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label>Nama Roti</label>
                            <input
                                type="text"
                                className="form-control"
                                onChange={(e) => setNama(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label>Kategori</label>
                            <select className="form-control" onChange={(e) => setKategoriId(e.target.value)} defaultValue="">
                                <option disabled value="">Pilih Kategori</option>
                                {kategori.map((item) => (
                                    <option key={item.id} value={item.id}>{item.nama}</option>
                                    ))}
                            </select>
                        </div>

                        <div className="mb-3">
                            <label>Harga</label>
                            <input type="number" className="form-control" onChange={
                                (e) =>
                                    setHarga(Number(e.target.value))
                                }
                            />
                        </div>

                        <button type="submit" className="btn btn-primary">Save Roti</button>
                    </form>
                </div>
            </div>
        </div>
    )
}