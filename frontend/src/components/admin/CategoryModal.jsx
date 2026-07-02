import { useState, useEffect } from 'react';

export default function CategoryModal({
    open,
    onClose,
    onSubmit,
    initialData,
}) {

    const [name, setName] = useState('');
    const [icon, setIcon] = useState('');

    useEffect(() => {
        if (initialData) {
            setName(initialData.name);
            setIcon(initialData.icon_url || '');
        } else {
            setName('');
            setIcon('');
        }
    }, [initialData, open]);

    if (!open) return null;

    function submit(e) {
        e.preventDefault();

        onSubmit({
            name,
            icon_url: icon,
        });
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

            <div className="bg-ngip-panel rounded-xl w-[400px] p-6">

                <h2 className="text-xl font-bold mb-5">
                    {initialData ? 'Edit Category' : 'Add Category'}
                </h2>

                <form onSubmit={submit} className="space-y-4">

                    <div>
                        <label className="text-sm">Category Name</label>

                        <input
                            value={name}
                            onChange={(e)=>setName(e.target.value)}
                            required
                            className="w-full mt-1 bg-black/20 border border-white/10 rounded-lg px-3 py-2"
                        />
                    </div>

                    <div>
                        <label className="text-sm">Icon URL (optional)</label>

                        <input
                            value={icon}
                            onChange={(e)=>setIcon(e.target.value)}
                            className="w-full mt-1 bg-black/20 border border-white/10 rounded-lg px-3 py-2"
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-white/10 rounded-lg"
                        >
                            Cancel
                        </button>

                        <button
                            className="px-4 py-2 bg-ngip-accent text-black rounded-lg"
                        >
                            Save
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}