import React from "react";

class ChildComponent extends React.Component {
    state = {
        showJobs: false
    }
    handleShowHide = () => {
        this.setState({
            showJobs: !this.state.showJobs
        })
    }
    handleOnclickDeleteJob = (job) => {
        //console.log(job);
        this.props.deleteAJob(job)
    }
    render() {
        // let name = "MEss";
        let { arrJobs } = this.props;
        let { showJobs } = this.state;
        return (
            <>

                <div>List Job</div>
                {showJobs === false ?
                    <div>
                        <button onClick={() => this.handleShowHide()}>Show</button>
                    </div>
                    :
                    <>
                        <div className="listJob">
                            {
                                arrJobs.map((item, index) => {
                                    return (
                                        <div key={item.id}>
                                            {item.title} : {item.salary} $
                                            <span onClick={() => this.handleOnclickDeleteJob(item)}>x</span>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div>
                            <button onClick={() => this.handleShowHide()}>Hide</button>
                        </div>
                    </>
                }



            </>

        )
    }
}
export default ChildComponent;