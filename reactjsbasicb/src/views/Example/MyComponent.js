import React from "react";
import ChildComponent from "./ChildComponent";
import AddComponent from "./AddComponent";
class MyComponent extends React.Component {

    state = {

        arrJobs: [
            { id: 'abcJob1', title: 'Deverloper', salary: '500' },
            { id: 'abcJob2', title: 'Tester', salary: '400' },
            { id: 'abcJob3', title: 'Project manager', salary: '1000' }
        ]
    }
    addNewJob = (job) => {
        console.log('job');
        this.setState({
            arrJobs: [...this.state.arrJobs, job]
        })
    }
    deleteAJob = (job) => {
        console.log(job);
        console.log(job.id);

        let currentJobs = this.state.arrJobs;
        currentJobs = currentJobs.filter(item => item.id !== job.id);
        this.setState({
            arrJobs: currentJobs
        })

    }
    render() {
        // let name = "MEss";
        return (
            <>
                <AddComponent addNewJob={this.addNewJob} arrJobs={this.state.arrJobs} />
                <ChildComponent
                    arrJobs={this.state.arrJobs}
                    deleteAJob={this.deleteAJob}
                />

            </>

        )
    }
}
export default MyComponent;