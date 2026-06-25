'use client'

import { api } from "@/lib/axios"
import { useEffect, useState } from "react"
import { IRoti } from "../admin/roti/page"
import { showToast } from "@/components/toast/Toast"

export default function UserDashboardPage() {
    const [rotis, setRotis] = useState<IRoti[]>([])
    const [selectedRoti, setSelectedRoti] = useState<IRoti | null>(null)

    const getData = async () => {
        try {
            const res = await api.get('roti')
            setRotis(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    const handleBuy = () => {
        if (!selectedRoti) return
        showToast(
            `Berhasil membeli ${selectedRoti.nama}`,
            "success"
        )
    }

    return (
        <div className="container mt-4">
            <h3 className="mb-4">Daftar Roti</h3>

            <div className="row">
                {rotis.map((roti) => (
                    <div
                        key={roti.id}
                        className="col-md-4 col-sm-6 col-12 mb-3"
                    >
                        <div className="card shadow-sm h-100">
                            <div className="card-body">
                                <h5 className="card-title">
                                    {roti.nama}
                                </h5>

                                <p className="card-text text-muted">
                                    {roti.kategori?.nama ?? "Tanpa Kategori"}
                                </p>

                                <h6 className="fw-bold">
                                    Rp {roti.harga.toLocaleString('id-ID')}
                                </h6>

                                <div className="mt-3">
                                    <button
                                        className="btn btn-success w-100"
                                        data-bs-toggle="modal"
                                        data-bs-target="#buyModal"
                                        onClick={() => setSelectedRoti(roti)}
                                    >
                                        Beli
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="modal fade" id="buyModal" tabIndex={-1}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5>Konfirmasi Pembelian</h5>
                            <button
                                className="btn-close"
                                data-bs-dismiss="modal"
                            />
                        </div>

                        <div className="modal-body">
                            {selectedRoti && (
                                <>
                                    <p>
                                        Nama Roti:
                                        <strong> {selectedRoti.nama}</strong>
                                    </p>

                                    <p>
                                        Kategori:
                                        <strong>
                                            {" "}
                                            {selectedRoti.kategori?.nama ??
                                                "-"}
                                        </strong>
                                    </p>

                                    <p>
                                        Harga:
                                        <strong>
                                            {" "}
                                            Rp{" "}
                                            {selectedRoti.harga.toLocaleString(
                                                'id-ID'
                                            )}
                                        </strong>
                                    </p>
                                </>
                            )}
                        </div>

                        <div className="modal-footer">
                            <button className="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                            <button className="btn btn-success" onClick={handleBuy} data-bs-dismiss="modal">Konfirmasi Beli</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}