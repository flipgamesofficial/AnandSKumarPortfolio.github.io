using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class Spawn_Rover : MonoBehaviour
{
    public List<GameObject> addedComponents;
    public int childCount =0;
    [SerializeField] private Camera _camera;
    public List<GameObject> roverParts;
    public List<GameObject> spawnedPoints;
    public GameObject roverParent,body,roverBase,bodyComponent;
    private GameObject _rightWheel, _leftWheel;
    public List<GameObject> _bodyParts;
    public GameObject UI;
    public float scale;
    public Transform spawnPoint;
    public CircleCollider2D bodyOffset;
    private void Start()
    {
        _uiInstancer(spawnedPoints, roverParts);
    }

    private void _uiInstancer(List<GameObject> panelList, List<GameObject> prefabList)
    {
        for (int i = 0; i < panelList.Count; i++)
        {
            var instanceObj = prefabList[i].gameObject;
            var instancepos = panelList[i].transform.position;
            var instanceAmount = prefabList[i].gameObject.GetComponent<Component_ID>().instanceAmount;
            panelList[i].GetComponent<GridLayoutGroup>().cellSize = prefabList[i].gameObject.GetComponent<RectTransform>().rect.size;
            panelList[i].GetComponent<GridLayoutGroup>().spacing = -(prefabList[i].gameObject.GetComponent<RectTransform>().rect.size);
            if (instanceAmount != 0)
            {
                for (var j = 0; j < instanceAmount; j++)
                {
                    var obj = Instantiate(instanceObj, instancepos, instanceObj.gameObject.GetComponent<RectTransform>().rotation);
                    obj.transform.SetParent(panelList[i].transform);
                    var uiScale = obj.GetComponent<Component_ID>().slotScale;
                    obj.transform.localScale = new Vector3(uiScale.x, uiScale.x, 0);
                }
            }
            else
            {
                var obj = Instantiate(instanceObj, instancepos, instanceObj.gameObject.GetComponent<RectTransform>().rotation);
                obj.transform.SetParent(panelList[i].transform);
                var uiScale = obj.GetComponent<Component_ID>().slotScale;
                obj.transform.localScale = new Vector3(uiScale.x, uiScale.y, 0);
            }
            if (i == prefabList.Count - 1) break;
        }
    }
    
    private void Update()
    {
        if (transform.childCount > childCount)
        {
            addedComponents.Add(transform.GetChild(childCount).gameObject);
            childCount++;
            removeBase();
        }
    }

    private void removeBase()
    {
        addedComponents.RemoveAll(obj =>
        {
            if (obj == null) return true;
            var type = obj.GetComponent<Component_ID>();
            return type != null && type.objectType == Component_ID.ObjectType.BaseBody;
        });
        addedComponents.RemoveAll(obj =>obj.gameObject.CompareTag("Connection"));
    }

    public void OKbutton()
    {
        StartCoroutine(spawn());
    }

    IEnumerator spawn()
    {
        foreach (GameObject roverPart in addedComponents)
        {
            var Pos = roverPart.transform.position;
            Pos = _camera.ScreenToWorldPoint(Pos);
            Pos = new Vector3(Pos.x, Pos.y, 0);
            var R = Instantiate(roverPart,Pos,roverPart.GetComponent<RectTransform>().rotation);
            roverPart.gameObject.SetActive(false);
            var componentID = R.GetComponent<Component_ID>();
            var scale = componentID.scale;
            R.transform.localScale = new Vector3(scale.x, scale.y, 0);
            
            if (componentID.objectType == Component_ID.ObjectType.WheelLeft ||
                componentID.objectType == Component_ID.ObjectType.WheelRight)
            {
                componentID.instantiated = true;
            }

            if (componentID.objectType == Component_ID.ObjectType.Body)
            {
                _bodyParts.Add(R.gameObject);
            }
            
            if (componentID.objectType == Component_ID.ObjectType.WheelLeft)
            {
                _leftWheel = R;
                _leftWheel.transform.SetParent(roverParent.transform);
            }

            if (componentID.objectType == Component_ID.ObjectType.WheelRight)
            {
                _rightWheel = R;
                _rightWheel.transform.SetParent(roverParent.transform);
            }
            var S =roverParent.gameObject.GetComponent<Rover_Control>().spawnedObjects;
            S.Add(roverPart);
        }
        //Body Parts
        var roverScript = roverParent.GetComponent<Rover_Control>();
        var leftParent =_leftWheel.GetComponent<Component_ID>().objectParent;
        var rightParent = _rightWheel.GetComponent<Component_ID>().objectParent;
        _leftWheel.GetComponent<RectTransform>().localScale = new Vector3(scale, scale, scale);
        _rightWheel.GetComponent<RectTransform>().localScale = new Vector3(scale,scale,scale);
        var bodyScale = roverBase.GetComponent<RectTransform>().localScale;
        
        //Main Body
        Vector2 mainbodyPoint = (rightParent.transform.localPosition - leftParent.transform.localPosition);
        body.gameObject.GetComponent<RectTransform>().anchoredPosition = mainbodyPoint;
        leftParent.transform.SetParent(body.transform);
        rightParent.transform.SetParent(body.transform);
        var distance = Vector3.Distance(rightParent.transform.position,leftParent.transform.position);
        roverBase.GetComponent<RectTransform>().localScale = new Vector3(distance,0.24f, 0);
        var rpos =roverBase.GetComponent<RectTransform>().anchoredPosition;
        roverBase.GetComponent<RectTransform>().anchoredPosition =new Vector2(rpos.x,rpos.y-.2f);
        leftParent.transform.localPosition = new Vector3(-distance/2, -.2f, 0);
        rightParent.transform.localPosition = new Vector3(distance/2, -.2f, 0);
        
        //Rover enable
        roverScript.valueAssigned = true;
        roverScript.roverWheel1 = _leftWheel.GetComponent<Component_ID>().wheelObj;
        roverScript.roverWheel2 = _rightWheel.GetComponent<Component_ID>().wheelObj;
        roverScript.roverWheel1.AddComponent<DistanceJoint2D>().connectedBody = roverScript.roverWheel2.GetComponent<Rigidbody2D>();
        
        GameController.RoverSpawned = true;
        yield return new WaitForSeconds(.5f); 
        
        foreach (var gameObject in _bodyParts)
        {
            gameObject.transform.SetParent(body.transform);
            var offset = bodyOffset.radius / 2;
            var pos = gameObject.GetComponent<RectTransform>().anchoredPosition;
            gameObject.GetComponent<RectTransform>().anchoredPosition =new Vector2(pos.x,pos.y);
            if (gameObject.GetComponent<Component_ID>().isRigidBodyNeeded== true)
            {
                gameObject.GetComponent<Rigidbody2D>().simulated = true;
            }
        }
        UI.SetActive(false);
    }
    
}
