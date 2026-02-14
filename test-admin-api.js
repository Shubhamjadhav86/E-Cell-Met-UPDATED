
// Native fetch is available in Node 18+

async function testAdminAPI() {
    const baseUrl = 'http://localhost:3000/api/admin/applications';

    console.log('1. Fetching TEC Applications...');
    try {
        const res = await fetch(`${baseUrl}?formType=TEC`);
        if (!res.ok) {
            console.error('Failed to fetch:', res.status, res.statusText);
            return;
        }
        const data = await res.json();
        console.log(`Found ${data.length} applications.`);

        if (data.length === 0) {
            console.log('No applications to test update on.');
            return;
        }

        const target = data[0];
        console.log(`2. Testing update on ID: ${target._id} (Current Status: ${target.status})`);

        const newStatus = target.status === 'approved' ? 'pending' : 'approved';
        console.log(`   Attempting to set status to: ${newStatus}`);

        const updateRes = await fetch(baseUrl, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: target._id,
                formType: 'TEC',
                status: newStatus
            })
        });

        if (!updateRes.ok) {
            console.error('Update failed:', updateRes.status, updateRes.statusText);
            const errText = await updateRes.text();
            console.error('Error details:', errText);
        } else {
            const updatedData = await updateRes.json();
            console.log('Update successful!');
            console.log('New Status:', updatedData.status);
        }

    } catch (err) {
        console.error('Test failed:', err);
    }
}

testAdminAPI();
