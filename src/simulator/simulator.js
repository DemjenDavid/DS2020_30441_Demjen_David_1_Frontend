import React from "react";
import { withRouter } from 'react-router-dom';
import {
    Button,
    CardHeader,
    Container,
    Row
} from 'reactstrap';
import * as Send from './send'
let ScrollBox = require('react-scroll-box').ScrollBox;

let lines = [];
let content = "";
let fileReader;
let messages = [];
let userId = 'c5428fa6-989b-4147-adca-f637dc91105d';

let amqp = require('amqplib/callback_api');
const { SSL_OP_EPHEMERAL_RSA } = require('constants');

const { promisify } = require('util')
const sleep = promisify(setTimeout)

async function asyncForEach(array, callback) {
    for (let index = 0; index < array.length; index++) {
        await callback(array[index], index, array);
    }
}

function sendMessages(){
    amqp.connect('amqp://localhost', async function (error0, connection) {

        if (error0) {
            throw error0;
        }

        await asyncForEach (messages, async (element) => {
            await sleep(1000);
            connection.createChannel(async function(error1, channel) {
                if (error1) {
                    throw error1;
                }
                var queue = 'hello';
                var msg = 'Hello world';

                channel.assertQueue(queue, {
                    durable: false
                });

                channel.sendToQueue(queue, Buffer.from(JSON.stringify(element)));
                console.log(" [x] Sent %s", element);
            });

        });

        console.log('b')

        setTimeout(function() {
            connection.close();
            process.exit(0)
        }, 500);

    });
};
function sendMessage(){
    console.log(messages[0]);
    Send.sendMessage(messages[0]);
    messages.shift();

    // amqp.connect('amqp://localhost', async function (error0, connection) {
    //
    //     if (error0) {
    //         throw error0;
    //     }
    //
    //         connection.createChannel(async function(error1, channel) {
    //             if (error1) {
    //                 throw error1;
    //             }
    //             var queue = 'hello';
    //             var msg = messages[0];
    //             messages.shift();
    //
    //             channel.assertQueue(queue, {
    //                 durable: false
    //             });
    //
    //             channel.sendToQueue(queue, Buffer.from(JSON.stringify(msg)));
    //             console.log(" [x] Sent %s", msg);
    //         });
    //
    //
    //
    //     console.log('b')
    //
    //     setTimeout(function() {
    //         connection.close();
    //         process.exit(0)
    //     }, 500);
    //
    // });
};

const handleFileRead=async (e)=>{
        content = fileReader.result;
        lines = content.split("\n");
        console.log(content);
        let i =0;
        let tempEntry = {
            "userId":'',
            "startTime":'',
            "endTime":'',
            "activity":''
        };
        let tempArr=[];
        for(i=0;i<lines.length;i++){
            tempArr = lines[i].split("\t")
            tempEntry = {
                "userId":userId,
                "startTime": tempArr[0],
                "endTime": tempArr[2],
                "activity": tempArr[4]
            }
            // console.log(tempEntry);
            messages.push(tempEntry);
            tempArr=[]; tempEntry={};
        }
        console.log(messages);
    }

class Simulator extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            file : null
        }
    }

    
    
    onChangeHandler=event=>{
        this.setState({
          file: event.target.files[0],
          loaded: 0,
        })
        fileReader = new FileReader;
        fileReader.onload = handleFileRead;
        fileReader.readAsText(event.target.files[0]);
      }

    render(){
        return(
            <div>
                <CardHeader>
                    <strong>
                        Sensor Simulator
                    </strong>
                </CardHeader>
                <Container>
                    <Row>
                        Select file
                    </Row>
                    <Row>
                        <input type="file" name="file" onChange={this.onChangeHandler}/>
                    </Row>
                    <Button>
                        Send All
                    </Button>
                    <Button onClick={sendMessage}>
                        Send One
                    </Button>
                </Container>
                <Container>
                    <hr/>
                    <ScrollBox style={{height: '600px'}} >
                        Console
                    </ScrollBox>

                </Container>
            </div>
        );
    }

}

export default withRouter(Simulator);