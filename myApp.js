const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');

async function run() {
    try {
        await client.connect();
        console.log('connected to Mongo');

        const db = client.db('university');
        const students = db.collection('students');

        // Insert Many Documents
        const insertResult = await students.insertMany([
            { name: 'Omar', age: 24, department: 'IT' },
            { name: 'Mohamed', age: 22, department: 'Islamic' },
            { name: 'Faarax', age: 20, department: 'Accounting' },
            { name: 'Ayaan', age: 26, department: 'Bussiness' }
        ]);
        console.log('Inserted documents count:', insertResult.insertedCount);

        // Read All Documents
        const allStudents = await students.find({}).toArray();
        console.log('All students:', allStudents);

        //  Update One Document
         const updateResult = await students.updateOne(
            { name: 'Omar' },
            { $set: { department: 'CS' } }
        );
        console.log('Updated documents count:', updateResult.modifiedCount);

        // Delete One Document
        const deleteResult = await students.deleteOne({ name: 'Ayaan' });
        console.log('Deleted documents count:', deleteResult.deletedCount);

    } catch (err) {
        console.log('Error connecting to MongoDB', err);
    } finally {
        await client.close();
    }
}

run();
