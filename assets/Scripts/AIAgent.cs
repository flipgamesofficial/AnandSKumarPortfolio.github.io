using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.AI;
using UnityEngine.SceneManagement;
using Random = UnityEngine.Random;

public class AIAgent : MonoBehaviour
{
    public GameObject finalPosition;
    private NavMeshAgent _agent;
    private Rigidbody _rigidbody;
    public float rotationSpeed;
    public GameObject bone;
    private PlayerAttachmentPoints _playerAttachmentPoints;
    public AudioClip coinAudioClip, dogAudioClip;
    
    private void Awake()
    {
        _agent = GetComponent<NavMeshAgent>();
        _rigidbody = GetComponent<Rigidbody>();
        _agent.enabled = false;
        _rigidbody.isKinematic = true;
        GameplayManager.GameStarted += AgentInitialization;
        _agent.updateRotation = false;
        _playerAttachmentPoints = gameObject.GetComponent<PlayerAttachmentPoints>();
    }

    private void Start()
    {
        EquipObjects(GameCosmetics.Instance.beltUpgrades, _playerAttachmentPoints.beltPoint);
        EquipObjects(GameCosmetics.Instance.hatUpgrades, _playerAttachmentPoints.hatPoint);
        EquipObjects(GameCosmetics.Instance.sunglassUpgrades, _playerAttachmentPoints.sunglassPoint);
    }

    private void EquipObjects(List<ItemScripableObjectBase> items, GameObject attachmentPoint)
    {
        foreach (var item in items)
        {
            if (item.equipped)
            {
                var child = attachmentPoint.transform.Find(item.itemPrefab.name);
                if (child != null) child.gameObject.SetActive(true);
            }
        }
    }
    
    IEnumerator AgentState()
    {
        yield return new WaitForSeconds(.5f);
        while (true)
        {
            if (!_agent.hasPath || _agent.velocity.sqrMagnitude == 0f)
            {
                Refresh();
                break;
            }
            
            if (_agent.remainingDistance < 0.05f && _agent.pathStatus != NavMeshPathStatus.PathComplete)
            { 
                _FallLogic();
                break;
            }
            
            if (_agent.remainingDistance < 0.08f && _agent.pathStatus == NavMeshPathStatus.PathComplete)
            { 
                OnCompletion();
                break;
            }
            yield return null;
        }
        yield return null;
    }

    private void _FallLogic()
    {
        _agent.enabled = false;
        _rigidbody.isKinematic = false;
        _rigidbody.AddForce(Vector3.forward * 5, ForceMode.Impulse);
    }

    private void AgentInitialization()
    {
        _agent.enabled = true;
        _agent.Warp(transform.position);
        _agent.SetDestination(finalPosition.transform.position);
        StartCoroutine(AgentState());
    }

    private void OnCompletion()
    {
        _agent.enabled = false;
    }

    private void OnTriggerEnter(Collider other)
    {
        if (other.gameObject.CompareTag("Coin"))
        {
            GameManager.Instance.currentCoins += 5;
            Destroy(other.gameObject);
            GameplayManager.Instance.UpdateCoin();
            var randomPitch = Random.Range(0.8f, 1.2f);
            // AudioManager.Instance.PlaySfx(coinAudioClip,gameObject.transform,.5f,randomPitch);
        }
        
        if (other.gameObject.CompareTag("Final position"))
        {
            _agent.isStopped = true;
            Destroy(other.gameObject);
            bone.SetActive(true);
            StartCoroutine(NextLevel());
            var randomPitch = Random.Range(0.8f, 1.2f);
            // AudioManager.Instance.PlaySfx(dogAudioClip,gameObject.transform,.5f,randomPitch);
            Debug.Log(other.gameObject.name);
            GameplayManager.Instance.NextLevel(dogAudioClip.length);
        }

        if (other.gameObject.CompareTag("KillZone"))
        {
            GameplayManager.RestartGame();
        }
    }

    private void Update()
    {
        if (_agent.velocity.sqrMagnitude > Mathf.Epsilon) {
            Quaternion lookRotation = Quaternion.LookRotation(_agent.velocity.normalized);
            transform.rotation = Quaternion.Slerp(transform.rotation, lookRotation, Time.deltaTime * rotationSpeed);
        }
    }
    
    private void OnDisable()
    {
        GameplayManager.GameStarted -= AgentInitialization;
    }

    IEnumerator NextLevel()
    {
        yield return new WaitForSeconds(2f);
        if (SceneManager.GetActiveScene().buildIndex + 1 < SceneManager.sceneCountInBuildSettings)
        {
            SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex+1);
            yield return null;
        }
        else
        {
            SceneManager.LoadScene(1);
            yield return null;
        }
    }
    
    private void Refresh()
    {
        _agent.ResetPath();
        _agent.enabled = true;
        _agent.SetDestination(finalPosition.transform.position);
        StartCoroutine(AgentState());
    }
    
}
